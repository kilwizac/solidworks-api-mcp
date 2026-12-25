---
type: event
interface: DAssemblyDocEvents_FeatureSketchEditPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies, features, sketches]
---

# DAssemblyDocEvents_FeatureSketchEditPreNotifyEventHandler

Pre-notifies the user program when the user edits the definition of a sketch.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FeatureSketchEditPreNotifyEventHandler(System.Object EditFeature, System.Object featureSketch)
```

## Parameters

- `EditFeature` (System.Object): Feature that contains the sketch
- `featureSketch` (System.Object): Edited sketch

## Remarks

If developing a C++ application, use swAssemblyFeatureSketchEditPreNotify to register for this notification.

If the sketch is not part of a feature, then the editFeature object is NULL.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
