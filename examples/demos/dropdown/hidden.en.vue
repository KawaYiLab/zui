<template>
  <z-dropdown :hide-on-command="false">
    <z-button hollow icon="arrow-bottom">
      <span>Dropdown List</span>
    </z-button>
    <template #dropdown>
      <z-dropdown-item command="30">Lv.30</z-dropdown-item>
      <z-dropdown-item command="40">Lv.40</z-dropdown-item>
      <z-dropdown-item command="50">Lv.50</z-dropdown-item>
      <z-dropdown-item command="60" disabled>Lv.60</z-dropdown-item>
    </template>
  </z-dropdown>
</template>
