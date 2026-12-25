---
type: event
interface: DAssemblyDocEvents_ComponentReferredDisplayStateChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_ComponentReferredDisplayStateChangeNotifyEventHandler

Fired when a component's referenced display state changes.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_ComponentReferredDisplayStateChangeNotifyEventHandler(System.Object componentModel, System.String CompName, System.Int32 oldDSId, System.String oldDSName, System.Int32 newDSId, System.String newDSName)
```

## Parameters

- `componentModel` (System.Object): IComponent2 whose referenced display state is changing
- `CompName` (System.String): Name of component
- `oldDSId` (System.Int32): Original referenced display state ID of the component
- `oldDSName` (System.String): Original referenced display state name for the component
- `newDSId` (System.Int32): New referenced display state ID of the component
- `newDSName` (System.String): New referenced display state name for the component

## Remarks

If developing a C++ application, use ComponentReferredDisplayStateChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Fire Notification When Component Referenced Display State Changes (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Component_Referenced_Display_State_Changes_Example_CSharp.htm)
- [Fire Notification When Component Referenced Display State Changes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Component_Referenced_Display_State_Changes_Example_VBNET.htm)
- [Fire Notification When Component Referenced Display State Changes (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Component_Referenced_Display_State_Changed_Example_VB.htm)
