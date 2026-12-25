---
type: property
interface: ICoreFeatureData
member: DraftOutward
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# ICoreFeatureData.DraftOutward

Gets or sets whether draft is applied outward on this core feature.

## Signature

```csharp
System.Boolean DraftOutward {get; set;}
```

## Return Value

True if draft is applied outward, false if not

## Remarks

To set this property, ICoreFeatureData::UseDraft must be true.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Core Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_CSharp.htm)
- [Get Core Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_VBNET.htm)
- [Get Core Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Core_Feature_Example_VB.htm)

## See Also

- `ICoreFeatureData.DraftAngle`
