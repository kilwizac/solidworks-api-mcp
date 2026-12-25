---
type: method
interface: IFeatureManager
member: InsertDerivedPattern2
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2017 SP0
categories: [features]
---

# IFeatureManager.InsertDerivedPattern2

Obsolete. See IFeatureManager::CreateFeature and the Remarks in IDerivedPatternFeatureData.

## Signature

```csharp
Feature InsertDerivedPattern2()
```

## Return Value

Derived pattern feature

## Remarks

Use IModelDocExtension::SelectByID2 to select the seed components and pattern feature in any order.

- seed component = 1
- pattern feature = 2

NOTE: A derived pattern feature is also called a pattern driven pattern feature.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0
