---
type: enum
name: swBomTableSortItemGroup_e
docset: swconst
member_count: 4
categories: [constants]
---

# swBomTableSortItemGroup_e

Categories for sorting bill of material table rows.

## Values

| Member | Value | Description |
|---|---|---|
| `swBomTableSortItemGroup_Assemblies` | 1 | Group table rows containing assemblies |
| `swBomTableSortItemGroup_None` |  | DO NOT USE |
| `swBomTableSortItemGroup_Other` | 3 | Group table rows containing user-defined items |
| `swBomTableSortItemGroup_Parts` | 2 | Group table rows containing parts |

## Remarks

These enumerator options are used by IBomTableSortData::ItemGroups to set the groupings for table sorting.

For example, when you set IBomTableSortData::ItemGroups to the following array, assemblies are grouped first, parts are grouped second, and other categories are grouped last:
1. swBomTableSortItemGroup_e.swBomTableSortItemGroup_Assemblies
2. swBomTableSortItemGroup_e.swBomTableSortItemGroup_Parts
3. swBomTableSortItemGroup_e.swBomTableSortItemGroup_Other
