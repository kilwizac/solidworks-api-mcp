---
type: method
interface: ICurveDrivenPatternFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# ICurveDrivenPatternFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this curve-driven pattern feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ICurveDrivenPatternFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition if you did.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create and Access Curve-driven Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Access_Curve-driven_Pattern_Feature_Example_CSharp.htm)
- [Create and Access Curve-driven Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Access_Curve-driven_Pattern_Feature_Example_VBNET.htm)
- [Create and Access Curve-driven Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Access_Curve-driven_Pattern_Feature_Example_VB.htm)
