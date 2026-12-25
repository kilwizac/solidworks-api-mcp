---
type: method
interface: ISimulation
member: GetFeature
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [features]
---

# ISimulation.GetFeature

Obsolete. Not superseded.

## Signature

```csharp
Feature GetFeature()
```

## Return Value

Feature

## Remarks

After using this method to get the feature, use either of the following methods to get the ISimulation interface:
- IFeature::GetSpecificFeature2
- IAssemblyDoc::GetSimulation

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
