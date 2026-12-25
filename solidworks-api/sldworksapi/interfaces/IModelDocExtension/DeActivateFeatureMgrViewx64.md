---
type: method
interface: IModelDocExtension
member: DeActivateFeatureMgrViewx64
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2026 SP1
categories: [core, features, ui]
---

# IModelDocExtension.DeActivateFeatureMgrViewx64

Deactivates a tab in the FeatureManager design tree view in x64 applications.

## Signature

```csharp
System.Boolean DeActivateFeatureMgrViewx64(ref System.Int64 AppView)
```

## Parameters

- `AppView` (System.Int64): Pointer to the FeatureManager design tree view to deactivate

## Return Value

True if view deactivated, false if not

## Availability

SOLIDWORKS 2026 SP01, Revision Number 34.1

## See Also

- `IModelDocExtension.ActivateFeatureMgrViewx64`
- `IModelDocExtension.AddFeatureMgrView3x64`
