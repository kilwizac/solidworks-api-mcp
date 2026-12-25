---
type: method
interface: IDimXpertPart
member: InsertDatum
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2011 SP0
categories: [parts]
---

# IDimXpertPart.InsertDatum

Inserts a datum for the selected face.

## Signature

```csharp
System.Boolean InsertDatum(DimXpertDimensionOption Option)
```

## Parameters

- `Option` (DimXpertDimensionOption): IDimXpertDimensionOption

## Return Value

True if datum is created, false if not

## Remarks

Before calling this method:
1. Call IDimXpertPart::GetDimOption to get an instance of IDimXpertDimensionOption.
2. Set IDimXpertDimensionOption::FeatureSelectorOptions.
3. Populate Option with the instance of IDimXpertDimensionOption.
4. Select a face to which to attach the datum.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get and Set Datum (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Datum_Example_CSharp.htm)
- [Get and Set Datum (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Datum_Example_VBNET.htm)
- [Get and Set Datum (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Datum_Example_VB.htm)

## See Also

- `IDimXpertPart.AutoDimensionScheme`
- `IDimXpertPart.InsertBasicDimension`
- `IDimXpertPart.InsertLocationDimension`
- `IDimXpertPart.InsertPattern`
- `IDimXpertPart.InsertSizeDimension`
