<template>
  <z-form inline>
    <z-form-item label="Keyword">
      <z-input placeholder="Please Input" style="width: 200px;"></z-input>
    </z-form-item>
    <z-form-item label="Zone">
      <z-select placeholder="Select" style="width: 200px;">
        <z-option value="all" label="All"></z-option>
        <z-option value="water" label="Off-topic"></z-option>
        <z-option value="guide" label="Guides"></z-option>
      </z-select>
    </z-form-item>
    <z-form-item>
      <z-button>Search</z-button>
    </z-form-item>
  </z-form>
</template>
