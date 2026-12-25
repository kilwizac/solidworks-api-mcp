---
type: method
interface: IBomTableAnnotation
member: GetAllCustomProperties
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP1
categories: [dimensions]
---

# IBomTableAnnotation.GetAllCustomProperties

Gets the list of available custom properties that can be used for a custom properties column in this BOM table annotation.

## Signature

```csharp
System.Object GetAllCustomProperties()
```

## Return Value

Array of strings of available custom properties

## Remarks

To get the number of custom properties, use IBomTableAnnotation::GetAllCustomPropertiesCount.

The list of available custom properties includes all of the items in the BOM table, which includes items from the file summary items and file custom properties that have been set.

## Availability

SOLIDWORKS 2004 SP1, Revision Number 12

## Examples

- [Get Available Custom Properties for BOM Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Available_Custom_Properties_for_BOM_Table_Example_VB.htm)

## See Also

- `IBomTableAnnotation.IGetAllCustomProperties`
- `IBomTableAnnotation.GetColumnCustomProperty`
