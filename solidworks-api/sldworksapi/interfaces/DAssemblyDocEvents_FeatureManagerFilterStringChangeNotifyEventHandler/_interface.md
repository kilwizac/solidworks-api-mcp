---
type: event
interface: DAssemblyDocEvents_FeatureManagerFilterStringChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies, features]
---

# DAssemblyDocEvents_FeatureManagerFilterStringChangeNotifyEventHandler

Fired when text is typed in the FeatureManager design tree filter or IModelDocExtension::FeatureManagerFilterString is called.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_FeatureManagerFilterStringChangeNotifyEventHandler(System.String FilterString)
```

## Parameters

- `FilterString` (System.String): String

## Remarks

If developing a C++ application, use swAssemblyFeatureManagerFilterStringChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
