---
type: property
interface: ISplitBodyFeatureData
member: Consume
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
readonly: false
---

# ISplitBodyFeatureData.Consume

Gets or sets whether the bodies in this Split feature are consumed.

## Signature

```csharp
System.Boolean Consume {get; set;}
```

## Return Value

True if the Split bodies are consumed, false if not

## Remarks

Consumed means the split bodies are removed from the part and do not appear in the Solid Bodies folder of the FeatureManager design tree.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Split Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Split-body_Feature_Example_VB.htm)
- [Create Split Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Split-body_Feature_Example_VBNET.htm)
- [Create Split Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Split-body_Feature_Example_CSharp.htm)

## See Also

- `IFeatureManager.PostSplitBody`
- `IFeatureManager.PreSplitBody`
