---
type: property
interface: IBomTableSortData
member: ItemGroups
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [documents]
readonly: false
---

# IBomTableSortData.ItemGroups

Gets and sets the categories into which the BOM table rows are grouped.

## Signature

```csharp
System.Object ItemGroups {get; set;}
```

## Return Value

Array of categories as defined in swBomTableSortItemGroup_e or null (see Remarks)

## Remarks

You can set this property in one of two ways:
- Specify null to indicate that the BOM table rows are not to be grouped into categories.
- Specify an array of swBomTableSortItemGroup_e enumerators to indicate that the BOM table rows are to be grouped into categories (assemblies, parts, user defined).

For example, when you set this property to an array of three enumerators in the following order, assemblies are grouped first, parts are grouped next, and user-defined categories are grouped last:
1. swBomTableSortItemGroup_e.swBomTableSortItemGroup_Assemblies
2. swBomTableSortItemGroup_e.swBomTableSortItemGroup_Parts
3. swBomTableSortItemGroup_e.swBomTableSortItemGroup_Other

To eliminate grouping into a category, do not include it in the array.

For example, when you set this property to the following array, no assemblies are grouped, parts are grouped first, and user-defined categories are grouped last:
1. swBomTableSortItemGroup_e.swBomTableSortItemGroup_Parts
2. swBomTableSortItemGroup_e.swBomTableSortItemGroup_Other

## Availability

SOLIDWORKS 2012 SP0 and later

## Examples

- [IBomTableSortData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBomTableSortData.html)
