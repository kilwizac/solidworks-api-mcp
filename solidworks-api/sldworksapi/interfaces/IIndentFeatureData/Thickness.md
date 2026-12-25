---
type: property
interface: IIndentFeatureData
member: Thickness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IIndentFeatureData.Thickness

Gets or sets the thickness of the indent feature.

## Signature

```csharp
System.Double Thickness {get; set;}
```

## Return Value

Thickness

## Remarks

This property applies to solid bodies only.

If IIndentFeatureData::IsCut is set to true (i.e., remove the intersection area of the target body), then there is no thickness.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Insert Indent Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Indent_Feature_Example_CSharp.htm)
- [Insert Indent Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Indent_Feature_Example_VBNET.htm)
- [Insert Indent Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Indent_Feature_Example_VB.htm)
