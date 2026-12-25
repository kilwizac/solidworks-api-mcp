---
type: event
interface: DPartDocEvents_RegenPostNotify2EventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [parts]
---

# DPartDocEvents_RegenPostNotify2EventHandler

Post-notifies the user program when a part document has been rebuilt or rolled back.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_RegenPostNotify2EventHandler(System.Object stopFeature)
```

## Parameters

- `stopFeature` (System.Object):

  - If a rollback, IFeature immediately below the rollback bar in the FeatureManager design tree
  - If a rebuild, NULL

## Remarks

If developing a C++ application, use swPartRegenPostNotify2 to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
