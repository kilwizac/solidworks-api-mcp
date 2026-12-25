---
type: event
interface: DAssemblyDocEvents_ConfigurationChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_ConfigurationChangeNotifyEventHandler

Gets information about an object or feature that has had one of its configurable parameters changed.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_ConfigurationChangeNotifyEventHandler(System.String ConfigurationName, System.Object Object, System.Int32 ObjectType, System.Int32 changeType)
```

## Parameters

- `ConfigurationName` (System.String): Name of the configuration that has changed
- `Object` (System.Object): Object that has changed
- `ObjectType` (System.Int32):

  Type of the object that has changed as defined in swSelectType_e:
  - swSelDIMENSIONS
  - swSelDATUMPOINTS
  - swSelDATUMPLANES
  - swSelDATUMAXES
  - swSelHELIX
  - swSelBODYFEATURES
  - swSelMATEGROUP
  - swSelMATES
  - swSelCOORDSYS
  - swSelCOMPONENTS
  - swSelCONFIGURATIONS
  - swSelSKETCHES
  - swSelREFCURVES
  - swSelDISPLAYSTATE

  All other types are returned as swSelUNSUPPORTED.
- `changeType` (System.Int32): Type of change as defined by swConfigurationChangeTypes_e

## Remarks

If developing a C++ application, use swAssemblyConfigurationChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
