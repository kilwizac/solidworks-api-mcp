---
type: method
interface: IModelDocExtension
member: GetLastFeatureAdded
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, features, ui]
---

# IModelDocExtension.GetLastFeatureAdded

Gets the last feature added to the model.

## Signature

```csharp
Feature GetLastFeatureAdded()
```

## Return Value

Feature

## Remarks

This method can access subfeature types such as mates, drawing views, and so on. For example, if you just added the first coincident mate to MateGroup, then IModelDocExtension::GetLastFeatureAdded will return Coincident1. IModelDoc2::FeatureByPositionReverse and IModelDoc2::IFeatureByPositionReverse will return MateGroup.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0
