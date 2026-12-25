---
type: event
interface: DAssemblyDocEvents_PromptBodiesToKeepNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_PromptBodiesToKeepNotifyEventHandler

Generated when a body is cut into multiple bodies.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_PromptBodiesToKeepNotifyEventHandler(System.Object Feature, ref System.Object Bodies)
```

## Parameters

- `Feature` (System.Object): Feature
- `Bodies` (System.Object): Array of bodies

## Remarks

If developing a C++ application, use swAssemblyPromptBodiesToKeepNotify to register for this notification.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
