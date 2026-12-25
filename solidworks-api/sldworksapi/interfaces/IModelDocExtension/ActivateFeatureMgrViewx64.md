---
type: method
interface: IModelDocExtension
member: ActivateFeatureMgrViewx64
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2026 SP1
categories: [core, features, ui]
---

# IModelDocExtension.ActivateFeatureMgrViewx64

Activates the specified FeatureManager view in x64 applications.

## Signature

```csharp
System.Int32 ActivateFeatureMgrViewx64(ref System.Int64 AppView)
```

## Parameters

- `AppView` (System.Int64): Pointer to a FeatureManager design tree view

## Return Value

Pane as defined by swFeatMgrPane_e where the view resides

## Remarks

See IFeatMgrView::ActivateView for examples you can tailor to use this method in x64 applications.

## Availability

SOLIDWORKS 2026 SP01, Revision Number 34.1
