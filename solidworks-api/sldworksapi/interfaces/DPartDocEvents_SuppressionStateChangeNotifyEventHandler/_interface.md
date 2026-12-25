---
type: event
interface: DPartDocEvents_SuppressionStateChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [parts]
---

# DPartDocEvents_SuppressionStateChangeNotifyEventHandler

Fired when the suppression state of a feature changes.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_SuppressionStateChangeNotifyEventHandler(Feature Feature, System.Int32 NewSuppressionState, System.Int32 PreviousSuppressionState, System.Int32 ConfigurationOption, ref System.Object ConfigurationNames)
```

## Parameters

- `Feature` (Feature): Feature whose suppression state changed
- `NewSuppressionState` (System.Int32): New suppression state for the feature as defined by swFeatureSuppressionAction_e
- `PreviousSuppressionState` (System.Int32): New suppression state for the feature as defined by swFeatureSuppressionAction_e
- `ConfigurationOption` (System.Int32): Configuration option as defined by swInConfigurationOpts_e
- `ConfigurationNames` (System.Object): Array of configurations in which the suppression state of the feature changes

## Remarks

If developing a C++ application, use swPartSuppressionStateChangeNotify to register for this notification.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
