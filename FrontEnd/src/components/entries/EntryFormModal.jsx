import { useEffect } from 'react';
import { Modal, Form, Input, Select, DatePicker, InputNumber } from 'antd';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

const { Option } = Select;

const EntryFormModal = ({ visible, onCancel, onSave, editingEntry }) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (editingEntry) {
        form.setFieldsValue({
          amount: editingEntry.amount,
          type: editingEntry.type,
          description: editingEntry.description,
          date: dayjs(editingEntry.date)
        });
      } else {
        form.resetFields();
        form.setFieldsValue({ type: 'expense', date: dayjs() });
      }
    }
  }, [visible, editingEntry, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const payload = {
        ...values,
        date: values.date.toISOString()
      };
      onSave(payload);
    } catch (error) {
      // Validation error caught by form
    }
  };

  return (
    <Modal
      title={editingEntry ? t('diary.editEntry') : t('diary.addEntry')}
      open={visible}
      onOk={handleOk}
      onCancel={onCancel}
      okText={t('common.save')}
      destroyOnClose
    >
      <Form form={form} layout="vertical" preserve={false}>
        <Form.Item name="type" label={t('common.type')} rules={[{ required: true, message: t('diary.typeRequired') }]}>
          <Select>
            <Option value="expense">{t('diary.expense')}</Option>
            <Option value="income">{t('diary.income')}</Option>
          </Select>
        </Form.Item>
        <Form.Item
          name="amount"
          label={t('diary.amount')}
          rules={[{ required: true, message: t('diary.amountRequired') }]}
        >
          <InputNumber min={0.01} step={0.01} style={{ width: '100%' }} prefix="$" />
        </Form.Item>
        <Form.Item
          name="description"
          label={t('common.description')}
          rules={[{ required: true, message: t('diary.descRequired') }]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="date" label={t('diary.date')} rules={[{ required: true, message: t('diary.dateRequired') }]}>
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EntryFormModal;
