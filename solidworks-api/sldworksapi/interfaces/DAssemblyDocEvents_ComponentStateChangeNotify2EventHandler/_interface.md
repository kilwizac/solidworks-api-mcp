---
type: event
interface: DAssemblyDocEvents_ComponentStateChangeNotify2EventHandler
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_ComponentStateChangeNotify2EventHandler

Obsolete. Superseded by DAssemblyDocEvents_ComponentStateChangeNotify3EventHandler.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_ComponentStateChangeNotify2EventHandler(System.Object componentModel, System.String CompName, System.Int16 oldCompState, System.Int16 newCompState)
```

## Parameters

- `componentModel` (System.Object): IComponent2
- `CompName` (System.String): Name of the component
- `oldCompState` (System.Int16): Previous state of the component as defined in swComponentSuppressionState_e
- `newCompState` (System.Int16): New state of the component as defined in swComponentSuppressionState_e

## Remarks

If developing a C++ application, use swAssemblyComponentStateChangeNotify2 to register for this notification.

SOLIDWORKS sends this notification:
- even if the assembly is not the active document.
- when a component gets suppressed due to an internal ID mismatch.
- not at all if a part is explicitly opened by the user or opened programmatically. In that case, SOLIDWORKS resolves the component part in any open assembly that references it. Your application must watch for the SOLIDWORKS event FileOpenNotify2.

When a component is resolved or unsuppressed, its model document becomes available to your application. Within this notification, you can get this object and register for other events. This might be useful for project data management (PDM) applications that want to ask the user to check out the assembly component if the user tries to make changes.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
