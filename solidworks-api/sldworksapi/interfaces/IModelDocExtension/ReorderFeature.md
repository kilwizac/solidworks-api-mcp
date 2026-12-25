---
type: method
interface: IModelDocExtension
member: ReorderFeature
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2015 SP0
categories: [core, features, ui]
---

# IModelDocExtension.ReorderFeature

Obsolete. Superseded by IModelDocExtension::ReorderFeature2.

## Signature

```csharp
System.Boolean ReorderFeature(System.String FeatureToMove, System.String TargetFeature, System.Int32 MoveLocation)
```

## Parameters

- `FeatureToMove` (System.String): Name of feature to move
- `TargetFeature` (System.String):

  Name of feature before or after which to move FeatureToMove; valid only if MoveLocation is swMoveLocation_e.swMoveAfter

  - or -

  Name of folder; valid only if MoveLocation is swMoveLocation_e.swMoveToFolder
- `MoveLocation` (System.Int32): Move type as defined by swMoveLocation_e

## Return Value

True if feature moved successfully, false if not

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IPartDoc.ReorderFeature`
- `IAssemblyDoc.ReorderComponents`
