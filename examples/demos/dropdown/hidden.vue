<template>
  <z-dropdown :hide-on-command="false">
    <z-button hollow icon="arrow-bottom">
      <span>下拉菜单</span>
    </z-button>
    <template #dropdown>
      <z-dropdown-item command="30">等级 Lv.30</z-dropdown-item>
      <z-dropdown-item command="40">等级 Lv.40</z-dropdown-item>
      <z-dropdown-item command="50">等级 Lv.50</z-dropdown-item>
      <z-dropdown-item command="60" disabled>等级 Lv.60</z-dropdown-item>
    </template>
  </z-dropdown>
</template>
