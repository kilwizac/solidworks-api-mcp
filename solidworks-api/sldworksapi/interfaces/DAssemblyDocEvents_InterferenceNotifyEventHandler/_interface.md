---
type: event
interface: DAssemblyDocEvents_InterferenceNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_InterferenceNotifyEventHandler

Notifies your program about an interference between parts in the assembly during the Move/Rotate Component command.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_InterferenceNotifyEventHandler(ref System.Object PComp, ref System.Object PFace)
```

## Parameters

- `PComp` (System.Object): Array of components that interfere
- `PFace` (System.Object): Array of faces that interfere

## Remarks

If developing a C++ application, use swAssemblyInterferenceNotify to register for this notification.

This notification is only sent when faces clash during the Move/Rotate Component command, which executes as an interactive drag of a component, and if collision detection is enabled in the user interface.

You can use this notification with IAssemblyDoc::IToolsCheckInterference3.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
