---
type: event
interface: DAssemblyDocEvents_ComponentConfigurationChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP4
categories: [assemblies]
---

# DAssemblyDocEvents_ComponentConfigurationChangeNotifyEventHandler

Fired when a reference component's configuration is being changed in an assembly.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_ComponentConfigurationChangeNotifyEventHandler(System.String componentName, System.String oldConfigurationName, System.String newConfigurationName)
```

## Parameters

- `componentName` (System.String): Name of reference component whose configuration is changing
- `oldConfigurationName` (System.String): Old name of reference component's configuration
- `newConfigurationName` (System.String): New name of reference component's configuration

## Remarks

If developing a C++ application, use swAssemblyComponentConfigurationChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2009 SP4, Revision Number 17.4

## Examples

- [Fire Notification When Changing Configuration of Reference Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Changing_Configuration_of_Reference_Component_Example_CSharp.htm)
- [Fire Notification When Changing Configuration of Reference Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Changing_Configuration_of_Reference_Component__Example_VBNET.htm)
- [Fire Notification When Changing Configuration of Reference Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Changing_Configuration_of_Reference_Component_Example_VB.htm)
