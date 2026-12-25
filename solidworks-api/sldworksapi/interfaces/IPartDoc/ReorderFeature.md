---
type: method
interface: IPartDoc
member: ReorderFeature
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, features, parts, ui]
---

# IPartDoc.ReorderFeature

Reorders features and their operations.

## Signature

```csharp
System.Boolean ReorderFeature(System.String FeatureToMove, System.String MoveAfterFeature)
```

## Parameters

- `FeatureToMove` (System.String): Name of the feature to move
- `MoveAfterFeature` (System.String): Name of the feature that now precedes the feature in the FeatureManager design tree

## Return Value

True if successful, false if not

## See Also

- `IPartDoc.FirstFeature`
- `IAssemblyDoc.ReorderComponents`
- `IModelDocExtension.ReorderFeature`
