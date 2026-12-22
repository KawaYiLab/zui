<template>
  <div>
    <z-dropdown size="extra">
      <z-button size="extra" hollow icon="arrow-bottom">
        <span>超大菜单</span>
      </z-button>
      <template #dropdown>
        <z-dropdown-item command="30">等级 Lv.30</z-dropdown-item>
        <z-dropdown-item command="40">等级 Lv.40</z-dropdown-item>
        <z-dropdown-item command="50">等级 Lv.50</z-dropdown-item>
        <z-dropdown-item command="60" disabled>等级 Lv.60</z-dropdown-item>
      </template>
    </z-dropdown>
    <z-dropdown size="large">
      <z-button size="large" hollow icon="arrow-bottom">
        <span>大型菜单</span>
      </z-button>
      <template #dropdown>
        <z-dropdown-item command="30">等级 Lv.30</z-dropdown-item>
        <z-dropdown-item command="40">等级 Lv.40</z-dropdown-item>
        <z-dropdown-item command="50">等级 Lv.50</z-dropdown-item>
        <z-dropdown-item command="60" disabled>等级 Lv.60</z-dropdown-item>
      </template>
    </z-dropdown>
  </div>
  <div>
    <z-dropdown>
      <z-button hollow icon="arrow-bottom">
        <span>默认菜单</span>
      </z-button>
      <template #dropdown>
        <z-dropdown-item command="30">等级 Lv.30</z-dropdown-item>
        <z-dropdown-item command="40">等级 Lv.40</z-dropdown-item>
        <z-dropdown-item command="50">等级 Lv.50</z-dropdown-item>
        <z-dropdown-item command="60" disabled>等级 Lv.60</z-dropdown-item>
      </template>
    </z-dropdown>
    <z-dropdown size="small">
      <z-button size="small" hollow icon="arrow-bottom">
        <span>小型菜单</span>
      </z-button>
      <template #dropdown>
        <z-dropdown-item command="30">等级 Lv.30</z-dropdown-item>
        <z-dropdown-item command="40">等级 Lv.40</z-dropdown-item>
        <z-dropdown-item command="50">等级 Lv.50</z-dropdown-item>
        <z-dropdown-item command="60" disabled>等级 Lv.60</z-dropdown-item>
      </template>
    </z-dropdown>
    <z-dropdown size="mini">
      <z-button size="mini" hollow icon="arrow-bottom">
        <span>超小菜单</span>
      </z-button>
      <template #dropdown>
        <z-dropdown-item command="30">等级 Lv.30</z-dropdown-item>
        <z-dropdown-item command="40">等级 Lv.40</z-dropdown-item>
        <z-dropdown-item command="50">等级 Lv.50</z-dropdown-item>
        <z-dropdown-item command="60" disabled>等级 Lv.60</z-dropdown-item>
      </template>
    </z-dropdown>
  </div>
</template>
