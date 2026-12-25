---
type: method
interface: IClearanceVerificationMgr
member: SetComponentsOrFacesToCheck
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2024 SP1
categories: [geometry]
---

# IClearanceVerificationMgr.SetComponentsOrFacesToCheck

Sets the components or faces for which to check clearances.

## Signature

```csharp
System.Boolean SetComponentsOrFacesToCheck(System.Object Components, System.Object Faces, out System.Int32 Errors)
```

## Parameters

- `Components` (System.Object): Array of components
- `Faces` (System.Object): Array of faces
- `Errors` (System.Int32): Error code as defined by swClearanceVerificationSetEntityErrors_e

## Return Value

True if components and/or faces successfully set, false if not

## Availability

SOLIDWORKS 2024 SP1 and later

## Examples

- [IClearanceVerificationMgr](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IClearanceVerificationMgr.html)
