---
type: event
interface: DSldWorksEvents_On3DExperienceStateChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2025 SP1
categories: [documents]
---

# DSldWorksEvents_On3DExperienceStateChangeNotifyEventHandler

Fired when 3DExperience changes state.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_On3DExperienceStateChangeNotifyEventHandler(System.Int32 newState)
```

## Parameters

- `newState` (System.Int32): New state as defined by sw3DExperienceState_e

## Remarks

If developing a C++ application, use swAppOn3DExperienceStateChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2025 SP01, Revision Number 33.1
