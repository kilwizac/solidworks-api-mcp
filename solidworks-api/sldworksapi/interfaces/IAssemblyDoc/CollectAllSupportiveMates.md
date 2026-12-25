---
type: method
interface: IAssemblyDoc
member: CollectAllSupportiveMates
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.CollectAllSupportiveMates

Gets all mates supportive of a mate controller in this assembly.

## Signature

```csharp
System.Object CollectAllSupportiveMates()
```

## Return Value

Array of supportive mates

## Remarks

This method is valid only if IAssemblyDoc::IsSupportedMatesAvailable is true.

To create a mate controller, see the Remarks section of IMateControllerFeatureData.

For more information about the Mate Controller feature, see the SOLIDWORKS Design user-interface help > Assemblies > Mates > Mate Controller topic.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

See the IMateControllerFeatureData examples.
