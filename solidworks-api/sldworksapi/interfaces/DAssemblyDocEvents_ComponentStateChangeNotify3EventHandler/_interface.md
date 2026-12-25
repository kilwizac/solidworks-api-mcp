---
type: event
interface: DAssemblyDocEvents_ComponentStateChangeNotify3EventHandler
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_ComponentStateChangeNotify3EventHandler

Fired whenever the state of a component within this assembly changes.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_ComponentStateChangeNotify3EventHandler(System.Object Component, System.String CompName, System.Int16 oldCompState, System.Int16 newCompState)
```

## Parameters

- `Component` (System.Object): IComponent2
- `CompName` (System.String): Name of the component
- `oldCompState` (System.Int16): Previous state of the component as defined in swComponentSuppressionState_e
- `newCompState` (System.Int16): New state of the component as defined in swComponentSuppressionState_e

## Remarks

If developing a C++ application, use swAssemblyComponentStateChangeNotify3 to register for this notification.

SOLIDWORKS Design sends this notification:
- even if the assembly is not the active document.
- when a component gets suppressed due to an internal ID mismatch.
- not at all if a part is explicitly opened by the user or opened programmatically. In that case, SOLIDWORKS Design resolves the component part in any open assembly that references it. Your application must watch for the SOLIDWORKS event FileOpenNotify2.

When a component is resolved or unsuppressed, its model document becomes available to your application. Within this notification, you can get this object and register for other events. This might be useful for project data management (PDM) applications that want to ask the user to check out the assembly component if the user tries to make changes.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
