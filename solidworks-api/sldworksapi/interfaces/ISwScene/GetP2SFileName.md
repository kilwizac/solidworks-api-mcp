---
type: method
interface: ISwScene
member: GetP2SFileName
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents, file-io]
---

# ISwScene.GetP2SFileName

Gets the scene file for this scene.

## Signature

```csharp
void GetP2SFileName(ref System.String Val)
```

The help page gives `Val` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Val` (System.String): Fully qualilfied path to a scene file (*.p2s)

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

See the ISwScene examples.
