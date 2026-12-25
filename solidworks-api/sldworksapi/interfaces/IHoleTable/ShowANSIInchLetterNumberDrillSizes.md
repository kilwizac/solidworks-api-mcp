---
type: property
interface: IHoleTable
member: ShowANSIInchLetterNumberDrillSizes
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [drawings]
readonly: false
---

# IHoleTable.ShowANSIInchLetterNumberDrillSizes

Gets or sets whether to display hole sizes in this hole table using ANSI inch letters and drill numbers.

## Signature

```csharp
System.Boolean ShowANSIInchLetterNumberDrillSizes {get; set;}
```

## Return Value

True to display hole sizes using ANSI inch letters and drill numbers, false to not

## Remarks

This property:
- corresponds to the Show ANSI inch letter and number drill sizes option in the Scheme section of the Hole Table PropertyManager page in SOLIDWORKS.
- is valid only for holes created with the Hole Wizard tool.
- specifies whether to display hole sizes as ANSI inch letters or drill numbers, for example, A or #40.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get Labels of Datum Origin (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Labels_of_Datum_Origin_Example_VB.htm)
- [Get Labels of Datum Origin (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Labels_of_Datum_Origin_Example_VBNET.htm)
- [Get Labels of Datum Origin (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Labels_of_Datum_Origin_Example_CSharp.htm)

## See Also

- `IHoleTable.CombineSameSize`
- `IHoleTable.CombineTags`
