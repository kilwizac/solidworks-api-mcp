---
type: event
interface: DAssemblyDocEvents_RegenNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_RegenNotifyEventHandler

Pre-notifies the user program when an assembly document is about to be rebuilt.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_RegenNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swAssemblyRegenNotify to register for this notification.

Use DAssemblyDocEvents RegenPostNotify2EventHandler to fire an event after the assembly is rebuilt.

You can also use IModelDoc2::GetUpdateStamp to determine when changes take place in this document.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

- [Fire Assembly Rebuild Events (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Regen_Post_Notify2_Event_Handler_Example_CSharp.htm)
- [Fire Assembly Rebuild Events (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Regen_Post_Notify2_Event_Handler_Example_VBNET.htm)
- [Fire Assembly Rebuild Events (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Regen_Post_Notify2_Event_Handler_Example_VB.htm)
