---
type: method
interface: IPartDoc
member: SetCosmosWorksMaterial
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, parts, ui]
---

# IPartDoc.SetCosmosWorksMaterial

Assigns the material to use during analysis to this part.

## Signature

```csharp
void SetCosmosWorksMaterial(System.String ConfigName, System.Int32 Type)
```

## Parameters

- `ConfigName` (System.String): Name of the configuration
- `Type` (System.Int32): Type of material to assign as defined by swCosmosWorksMat

## Return Value

True if the material is assigned, false if not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IComponent2.SetCosmosWorksMaterial`
