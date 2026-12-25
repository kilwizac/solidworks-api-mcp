---
type: method
interface: IPartDoc
member: ImportDiagnosisGapCloser
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [core, file-io, parts, ui]
---

# IPartDoc.ImportDiagnosisGapCloser

Allows you to repair a gap by moving the vertices on the edges surrounding the gap to new positions to close the gap on the imported model.

## Signature

```csharp
void ImportDiagnosisGapCloser(System.Double OldX, System.Double OldY, System.Double OldZ, System.Double NewX, System.Double NewY, System.Double NewZ, System.Boolean LastMove)
```

## Parameters

- `OldX` (System.Double): x coordinate of vertex to move
- `OldY` (System.Double): y coordinate of vertex to move
- `OldZ` (System.Double): z coordinate of vertex to move
- `NewX` (System.Double): x coordinate where to move the vertex
- `NewY` (System.Double): y coordinate where to move the vertex
- `NewZ` (System.Double): z coordinate where to move the vertex
- `LastMove` (System.Boolean): True if this move is the last move in a series of moves to close the gap, false if not

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IPartDoc.ImportDiagnosis`
- `IBody2.Diagnose`
- `IDiagnoseResult`
