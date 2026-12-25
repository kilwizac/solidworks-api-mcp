---
type: method
interface: IFeatureManager
member: FeatureAdvancedTableDrivenPattern
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2015 SP0
categories: [features]
---

# IFeatureManager.FeatureAdvancedTableDrivenPattern

Obsolete. See IFeatureManager::CreateFeature and the Remarks in IDimPatternFeatureData.

## Signature

```csharp
Feature FeatureAdvancedTableDrivenPattern()
```

## Return Value

Feature

## Remarks

This method inserts a variable pattern feature, which uses a table to store the dimensions and values of the pattern instances.

Call this method after calling IFeatureManager::InsertVaryInstanceOverride to create an advanced variable pattern feature.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0
