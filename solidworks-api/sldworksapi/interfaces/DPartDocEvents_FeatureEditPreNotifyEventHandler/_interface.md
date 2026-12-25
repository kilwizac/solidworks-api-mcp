---
type: event
interface: DPartDocEvents_FeatureEditPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, parts]
---

# DPartDocEvents_FeatureEditPreNotifyEventHandler

Pre-notifies the user program when the user edits the definition of a selected feature.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FeatureEditPreNotifyEventHandler(System.Object EditFeature)
```

## Parameters

- `EditFeature` (System.Object): Edited feature

## Remarks

The interface pointer is passed as an IDispatch. You then have to do a QueryInterface for the IFeature interface. Next, call IFeature::GetTypeName, and then call IFeature::GetSpecificFeature2.

If developing a C++ application, use swPartFeatureEditPreNotify to register for this event.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1
