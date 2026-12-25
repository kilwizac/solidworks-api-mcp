---
type: property
interface: ICoreFeatureData
member: DraftAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# ICoreFeatureData.DraftAngle

Gets or sets the angle of the draft for this core feature.

## Signature

```csharp
System.Double DraftAngle {get; set;}
```

## Return Value

Angle of draft

## Remarks

To set this property, ICoreFeatureData::UseDraft must be true.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Core Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_CSharp.htm)
- [Get Core Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_VBNET.htm)
- [Get Core Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_VB.htm)

## See Also

- `ICoreFeatureData.DraftOutward`
