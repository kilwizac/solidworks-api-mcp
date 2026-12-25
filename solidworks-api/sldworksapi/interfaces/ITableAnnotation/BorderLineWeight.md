---
type: property
interface: ITableAnnotation
member: BorderLineWeight
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
readonly: false
---

# ITableAnnotation.BorderLineWeight

Gets or sets the line weight of the border lines to the specified SOLIDWORKS-supplied weight for this table.

## Signature

```csharp
System.Int32 BorderLineWeight {get; set;}
```

## Return Value

Weight of border lines for this table as defined by swLineWeights_e

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get General Table Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_General_Table_Feature_Example_CSharp.htm)
- [Get General Table Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_General_Table_Feature_Example_VBNET.htm)
- [Get General Table Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_General_Table_Feature_Example_VB.htm)

## See Also

- `ITableAnnotation.GridLineWeight`
- `ITableAnnotation.BorderLineWeightCustom`
- `ITableAnnotation.GridLineWeightCustom`
