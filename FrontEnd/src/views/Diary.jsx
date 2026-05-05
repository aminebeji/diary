import { useState, useEffect } from 'react';
import { Table, Button, Popconfirm, Space, Tag } from 'antd';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

import ContentPanel from '../components/core/layout/ContentPanel';
import EntryFormModal from '../components/entries/EntryFormModal';
import useCrud from '../hooks/useCrud';

const Diary = () => {
  const { t } = useTranslation();
  const { data: entries, loading, fetchAll, createItem, updateItem, deleteItem } = useCrud('/entries');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleAdd = () => {
    setEditingEntry(null);
    setIsModalVisible(true);
  };

  const handleEdit = record => {
    setEditingEntry(record);
    setIsModalVisible(true);
  };

  const handleDelete = async id => {
    await deleteItem(id, t('diary.deletedSuccess'));
  };

  const handleSave = async payload => {
    let success = false;
    if (editingEntry) {
      success = await updateItem(editingEntry._id, payload, t('diary.updatedSuccess'));
    } else {
      success = await createItem(payload, t('diary.createdSuccess'));
    }
    if (success) {
      setIsModalVisible(false);
    }
  };

  const columns = [
    {
      title: t('diary.date'),
      dataIndex: 'date',
      key: 'date',
      render: text => dayjs(text).format('YYYY-MM-DD'),
      sorter: (a, b) => dayjs(a.date).unix() - dayjs(b.date).unix()
    },
    {
      title: t('common.description'),
      dataIndex: 'description',
      key: 'description'
    },
    {
      title: t('common.type'),
      dataIndex: 'type',
      key: 'type',
      render: type => <Tag color={type === 'income' ? 'green' : 'red'}>{t(`diary.${type}`).toUpperCase()}</Tag>,
      filters: [
        { text: t('diary.income'), value: 'income' },
        { text: t('diary.expense'), value: 'expense' }
      ],
      onFilter: (value, record) => record.type === value
    },
    {
      title: t('diary.amount'),
      dataIndex: 'amount',
      key: 'amount',
      render: (amount, record) => (
        <span style={{ color: record.type === 'income' ? 'green' : 'red' }}>
          {record.type === 'income' ? '+' : '-'}${amount.toFixed(2)}
        </span>
      ),
      sorter: (a, b) => a.amount - b.amount
    },
    {
      title: t('diary.actions'),
      key: 'actions',
      render: (_, record) => (
        <Space size="middle">
          <Button type="text" icon={<FontAwesomeIcon icon={faEdit} />} onClick={() => handleEdit(record)} />
          <Popconfirm
            title={t('diary.deleteConfirm')}
            onConfirm={() => handleDelete(record._id)}
            okText={t('common.yes')}
            cancelText={t('common.no')}
          >
            <Button type="text" danger icon={<FontAwesomeIcon icon={faTrash} />} />
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <ContentPanel title={t('diary.title')}>
      <div className="mb-4 flex justify-end">
        <Button type="primary" icon={<FontAwesomeIcon icon={faPlus} className="mr-2" />} onClick={handleAdd}>
          {t('diary.addEntry')}
        </Button>
      </div>

      <Table columns={columns} dataSource={entries} rowKey="_id" loading={loading} pagination={{ pageSize: 10 }} />

      <EntryFormModal
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onSave={handleSave}
        editingEntry={editingEntry}
      />
    </ContentPanel>
  );
};

export default Diary;
