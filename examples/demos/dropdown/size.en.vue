<template>
  <div>
    <z-dropdown size="extra">
      <z-button size="extra" hollow icon="arrow-bottom">
        <span>Extra List</span>
      </z-button>
      <template #dropdown>
        <z-dropdown-item command="30">Lv.30</z-dropdown-item>
        <z-dropdown-item command="40">Lv.40</z-dropdown-item>
        <z-dropdown-item command="50">Lv.50</z-dropdown-item>
        <z-dropdown-item command="60" disabled>Lv.60</z-dropdown-item>
      </template>
    </z-dropdown>
    <z-dropdown size="large">
      <z-button size="large" hollow icon="arrow-bottom">
        <span>Large List</span>
      </z-button>
      <template #dropdown>
        <z-dropdown-item command="30">Lv.30</z-dropdown-item>
        <z-dropdown-item command="40">Lv.40</z-dropdown-item>
        <z-dropdown-item command="50">Lv.50</z-dropdown-item>
        <z-dropdown-item command="60" disabled>Lv.60</z-dropdown-item>
      </template>
    </z-dropdown>
  </div>
  <div>
    <z-dropdown>
      <z-button hollow icon="arrow-bottom">
        <span>Default List</span>
      </z-button>
      <template #dropdown>
        <z-dropdown-item command="30">Lv.30</z-dropdown-item>
        <z-dropdown-item command="40">Lv.40</z-dropdown-item>
        <z-dropdown-item command="50">Lv.50</z-dropdown-item>
        <z-dropdown-item command="60" disabled>Lv.60</z-dropdown-item>
      </template>
    </z-dropdown>
    <z-dropdown size="small">
      <z-button size="small" hollow icon="arrow-bottom">
        <span>Small List</span>
      </z-button>
      <template #dropdown>
        <z-dropdown-item command="30">Lv.30</z-dropdown-item>
        <z-dropdown-item command="40">Lv.40</z-dropdown-item>
        <z-dropdown-item command="50">Lv.50</z-dropdown-item>
        <z-dropdown-item command="60" disabled>Lv.60</z-dropdown-item>
      </template>
    </z-dropdown>
    <z-dropdown size="mini">
      <z-button size="mini" hollow icon="arrow-bottom">
        <span>Mini List</span>
      </z-button>
      <template #dropdown>
        <z-dropdown-item command="30">Lv.30</z-dropdown-item>
        <z-dropdown-item command="40">Lv.40</z-dropdown-item>
        <z-dropdown-item command="50">Lv.50</z-dropdown-item>
        <z-dropdown-item command="60" disabled>Lv.60</z-dropdown-item>
      </template>
    </z-dropdown>
  </div>
</template>
