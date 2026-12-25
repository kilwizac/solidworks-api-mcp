---
type: event
interface: DPartDocEvents_FeatureSketchEditPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, parts, sketches]
---

# DPartDocEvents_FeatureSketchEditPreNotifyEventHandler

Pre-notifies the user program when the user edits the definition of a sketch.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FeatureSketchEditPreNotifyEventHandler(System.Object EditFeature, System.Object featureSketch)
```

## Parameters

- `EditFeature` (System.Object): Feature that contains the sketch
- `featureSketch` (System.Object): Edited sketch

## Remarks

The interface pointer is passed as an IDispatch. You then have to do a QueryInterface for the ISketch interface. If the sketch is not part of a feature, then EditFeature is NULL.

If developing a C++ application, use swPartFeatureSketchEditPreNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
