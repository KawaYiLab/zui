<template>
  <z-form inline>
    <z-form-item label="关键词">
      <z-input placeholder="请输入" style="width: 200px;"></z-input>
    </z-form-item>
    <z-form-item label="分区">
      <z-select placeholder="请选择" style="width: 200px;">
        <z-option value="all" label="全部"></z-option>
        <z-option value="water" label="灌水"></z-option>
        <z-option value="guide" label="攻略"></z-option>
      </z-select>
    </z-form-item>
    <z-form-item>
      <z-button>搜索</z-button>
    </z-form-item>
  </z-form>
</template>
