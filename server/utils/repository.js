import { isMongoConnected } from '../config/db.js';
import { localStore } from './localStore.js';

export function createRepository(collectionName, MongooseModel) {
  return {
    async find(filter = {}, sort = { createdAt: -1 }) {
      if (isMongoConnected()) {
        return MongooseModel.find(filter).sort(sort).lean();
      }
      const items = [...localStore.find(collectionName, filter)];
      const [sortKey, sortDir] = Object.entries(sort)[0] || ['createdAt', -1];
      return items.sort((a, b) => {
        const av = a[sortKey] ?? '';
        const bv = b[sortKey] ?? '';
        return sortDir === -1 ? (bv > av ? 1 : -1) : (av > bv ? 1 : -1);
      });
    },

    async findOne(filter = {}) {
      if (isMongoConnected()) {
        return MongooseModel.findOne(filter).lean();
      }
      return localStore.findOne(collectionName, filter);
    },

    async findById(id) {
      if (isMongoConnected()) {
        return MongooseModel.findById(id).lean();
      }
      return localStore.findById(collectionName, id);
    },

    async create(data) {
      if (isMongoConnected()) {
        const doc = await MongooseModel.create(data);
        return doc.toObject();
      }
      return localStore.insertOne(collectionName, data);
    },

    async insertMany(dataList) {
      if (isMongoConnected()) {
        const docs = await MongooseModel.insertMany(dataList);
        return docs.map((d) => d.toObject());
      }
      return localStore.insertMany(collectionName, dataList);
    },

    async updateById(id, updates) {
      if (isMongoConnected()) {
        return MongooseModel.findByIdAndUpdate(id, updates, { new: true }).lean();
      }
      return localStore.updateById(collectionName, id, updates);
    },

    async deleteById(id) {
      if (isMongoConnected()) {
        return MongooseModel.findByIdAndDelete(id).lean();
      }
      return localStore.deleteById(collectionName, id);
    },

    async count(filter = {}) {
      if (isMongoConnected()) {
        return MongooseModel.countDocuments(filter);
      }
      return localStore.count(collectionName, filter);
    },
  };
}
