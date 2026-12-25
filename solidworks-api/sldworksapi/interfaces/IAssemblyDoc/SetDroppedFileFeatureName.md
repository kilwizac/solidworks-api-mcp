---
type: method
interface: IAssemblyDoc
member: SetDroppedFileFeatureName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [assemblies, core, features, file-io, ui]
---

# IAssemblyDoc.SetDroppedFileFeatureName

Sets the name of the feature for the recently dropped file.

## Signature

```csharp
System.Boolean SetDroppedFileFeatureName(System.String FeatureName)
```

## Parameters

- `FeatureName` (System.String): Feature name

## Return Value

True if the feature name is set, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IAssemblyDoc.GetDroppedAtEntity`
- `IAssemblyDoc.SetDroppedFileConfigName`
- `IAssemblyDoc.SetDroppedFileName`
