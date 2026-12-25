---
type: event
interface: DAssemblyDocEvents_FeatureEditPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies, features]
---

# DAssemblyDocEvents_FeatureEditPreNotifyEventHandler

Pre-notifies the user program when the user edits the definition of a selected feature.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FeatureEditPreNotifyEventHandler(System.Object EditFeature)
```

## Parameters

- `EditFeature` (System.Object): Edited feature definition

## Remarks

If developing a C++ application, use swAssemblyFeatureEditPreNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
