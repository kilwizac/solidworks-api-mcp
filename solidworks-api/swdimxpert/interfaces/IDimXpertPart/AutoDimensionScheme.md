---
type: method
interface: IDimXpertPart
member: AutoDimensionScheme
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2011 SP0
categories: [dimensions, parts]
---

# IDimXpertPart.AutoDimensionScheme

Creates an Auto Dimension Scheme.

## Signature

```csharp
System.Boolean AutoDimensionScheme(DimXpertAutoDimSchemeOption Option)
```

## Parameters

- `Option` (DimXpertAutoDimSchemeOption): IDimXpertAutoDimSchemeOption

## Return Value

True if Auto Dimension Scheme is created, false if not

## Remarks

Before calling this method, call IDimXpertPart::GetAutoDimSchemeOption to populate the Option parameter.

## Availability

SOLIDWORKS 2011 SP0 and later

## Examples

- [Auto Dimension Scheme (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Auto_Dimension_Scheme_Example_CSharp.htm)
- [Auto Dimension Scheme (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Auto_Dimension_Scheme_Example_VBNET.htm)
- [Auto Dimension Scheme (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Auto_Dimension_Scheme_Example_VB.htm)

## See Also

- `IDimXpertPart.InsertBasicDimension`
- `IDimXpertPart.InsertDatum`
- `IDimXpertPart.InsertLocationDimension`
- `IDimXpertPart.InsertPattern`
- `IDimXpertPart.InsertSizeDimension`
