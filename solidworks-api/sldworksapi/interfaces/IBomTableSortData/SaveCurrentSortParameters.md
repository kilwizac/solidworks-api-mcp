---
type: property
interface: IBomTableSortData
member: SaveCurrentSortParameters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [documents, file-io]
readonly: false
---

# IBomTableSortData.SaveCurrentSortParameters

Gets and sets whether to save the current sort settings in the BOM table in the drawing.

## Signature

```csharp
System.Boolean SaveCurrentSortParameters {get; set;}
```

## Return Value

True to save the current sort settings in the BOM table, false to not

## Remarks

After setting this property to true, you must call IBomTableAnnotation::Sort to actually save the sort settings in the BOM table in the drawing. Thereafter, instead of setting all of the sorting parameters every time you instantiate a new IBomTableAnnotation for this table, you can simply call IBomTableAnnotation::ApplySavedSortScheme to re-sort the table using the sort settings saved in the BOM table.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IBomTableSortData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBomTableSortData.html)
