---
type: event
interface: DAssemblyDocEvents_AssemblyElectricalDataUpdateNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [assemblies]
---

# DAssemblyDocEvents_AssemblyElectricalDataUpdateNotifyEventHandler

Fired when the SOLIDWORKS Design software updates the electrical data.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_AssemblyElectricalDataUpdateNotifyEventHandler(System.Int32 saveType)
```

## Parameters

- `saveType` (System.Int32):

  - 0 = All streams
  - 2 = From-To list stream
  - 3 = Segment data stream
  - 4 = Wire list stream

## Remarks

If developing a C++ application, use swAssemblyElectricalDataUpdateNotify to register for this notification.

Third-party applications should handle this notification to reload the electrical data from the data streams when the SOLIDWORKS Design software writes to them. Currently, this event only occurs when a user exits a route.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4
