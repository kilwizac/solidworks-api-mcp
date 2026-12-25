---
type: method
interface: IModelDoc2
member: DeActivateFeatureMgrView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.DeActivateFeatureMgrView

Deactivates a tab in the FeatureManager design tree view.

## Signature

```csharp
System.Boolean DeActivateFeatureMgrView(ref System.Int32 AppView)
```

## Parameters

- `AppView` (System.Int32): Pointer to the FeatureManager design tree view

## Return Value

True if deactivated, false if not

## Remarks

This method is valid only for x86 applications.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.AddFeatureMgrView3`
- `IModelDocExtension.DeActivateFeatureMgrViewx64`
