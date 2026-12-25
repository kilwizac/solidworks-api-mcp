---
type: method
interface: IFeatureManager
member: InsertDerivedPattern
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2003 SP4
categories: [features]
---

# IFeatureManager.InsertDerivedPattern

Obsolete. Superseded by IFeatureManager::InsertDerivedPattern2.

## Signature

```csharp
Feature InsertDerivedPattern()
```

## Return Value

Derived pattern feature

## Remarks

Use IModelDocExtension::SelectByID2 to select the components, which must be ordered:
- seed component = 1
- pattern feature = 2

## Availability

SOLIDWORKS 2003 SP4, Revision Number 11.4

## See Also

- `IDerivedPatternFeatureData`
