---
type: method
interface: IFeatureManager
member: MoveToFolder
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFeatureManager.MoveToFolder

Moves the selected feature or folder in the Solid Bodies Feature Manager design tree structure to the specified folder in the Solid Bodies Feature Manager design tree structure.

## Signature

```csharp
System.Boolean MoveToFolder(System.String MoveToFeat, System.String MoveFromFeat, System.Boolean IsFolder)
```

## Parameters

- `MoveToFeat` (System.String): Folder to which to move feature
- `MoveFromFeat` (System.String): Folder from which to move feature
- `IsFolder` (System.Boolean): True if feature is a folder, false if a feature

## Return Value

True if feature is moved, false if not

## Remarks

This method is specific to the Solid Bodies folder only; it does not work for components.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
