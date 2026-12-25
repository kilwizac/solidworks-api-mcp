---
type: method
interface: IDimXpertPart
member: InsertPattern
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2011 SP0
categories: [parts]
---

# IDimXpertPart.InsertPattern

Inserts a linked, manual, or collection pattern using the selected faces.

## Signature

```csharp
System.Boolean InsertPattern(DimXpertDimensionOption Option, System.Int32 PatternType, System.Boolean FindAll)
```

## Parameters

- `Option` (DimXpertDimensionOption): IDimXpertDimensionOption
- `PatternType` (System.Int32):

  0 = linked

  1 = manual

  2 = collection
- `FindAll` (System.Boolean): True to select similar faces for PatternTypes 1 and 2, false to not. (see Remarks)

## Return Value

False

## Remarks

Before calling this method:
1. Call IDimXpertPart::GetDimOption to get an instance of IDimXpertDimensionOption.
2. Set IDimXpertDimensionOption::FeatureSelectorOptions to swDimXpertFeatureSelectorOption_Default to enable the FindAll property. If IDimXpertDimensionOption::FeatureSelectorOptions is set to anything other than the default, the FindAll setting is not in force.)
3. Populate Option with the instance of IDimXpertDimensionOption.
4. Select the features according to PatternType:
   1. If PatternType is linked, then select one feature to automatically select all features of the pattern.
   2. If PatternType is manual or collection and FindAll is set to true, then select one feature to automatically select all similar features on the face.
5. Set the selection mark for each selected feature to a unique value that is greater than 50.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get and Set Pattern (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Pattern_Example_CSharp.htm)
- [Get and Set Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Pattern_Example_VBNET.htm)
- [Get and Set Pattern (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_and_Set_Pattern_Example_VB.htm)

## See Also

- `IDimXpertPart.AutoDimensionScheme`
- `IDimXpertPart.InsertBasicDimension`
- `IDimXpertPart.InsertDatum`
- `IDimXpertPart.InsertLocationDimension`
- `IDimXpertPart.InsertSizeDimension`
