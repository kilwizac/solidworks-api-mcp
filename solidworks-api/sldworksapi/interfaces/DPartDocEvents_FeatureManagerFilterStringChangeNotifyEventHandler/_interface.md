---
type: event
interface: DPartDocEvents_FeatureManagerFilterStringChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features, parts]
---

# DPartDocEvents_FeatureManagerFilterStringChangeNotifyEventHandler

Fired when text is typed in the FeatureManager design tree filter or IModelDocExtension::FeatureManagerFilterString is called.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_FeatureManagerFilterStringChangeNotifyEventHandler(System.String FilterString)
```

## Parameters

- `FilterString` (System.String): String

## Remarks

If developing a C++ application, use swPartFeatureManagerFilterStringChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
