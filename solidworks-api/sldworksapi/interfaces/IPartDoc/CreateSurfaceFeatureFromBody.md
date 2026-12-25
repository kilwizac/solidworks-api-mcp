---
type: method
interface: IPartDoc
member: CreateSurfaceFeatureFromBody
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [core, features, geometry, parts, ui]
---

# IPartDoc.CreateSurfaceFeatureFromBody

Creates a surface feature from a body.

## Signature

```csharp
System.Object CreateSurfaceFeatureFromBody(System.Object Body, System.Int32 Options)
```

## Parameters

- `Body` (System.Object): Body from which to create surface feature
- `Options` (System.Int32): Surface feature options as defined in swCreateFeatureBodyOpts_e

## Return Value

Surface feature array

## Availability

SOLIDWORKS 2001 FCS, Revision number 9.0

## Examples

- [Create Loft Surface Body and Change Into Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Loft_Surface_Body_and_Change_Into_Feature_Example_VB.htm)

## See Also

- `IPartDoc.ICreateSurfaceFeatureFromBody`
- `IPartDoc.ICreateSurfaceFeatureFromBodyCount2`
- `IPartDoc.ICreateFeatureFromBody4`
- `IPartDoc.CreateFeatureFromBody3`
