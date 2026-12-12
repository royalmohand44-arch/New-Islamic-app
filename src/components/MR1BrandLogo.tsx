import React from 'react';

export interface MR1BrandLogoProps {
  className?: string;
  size?: number | string;
  color?: string;
  variant?: 'full' | 'monogram';
  style?: React.CSSProperties;
}

/**
 * MR1 Official Brand Logo (مهند رجب MR1)
 * Authentic vector recreation of the official logo with transparent background.
 * Adapts dynamically to any theme color via `fill="currentColor"` or custom color prop.
 */
export const MR1BrandLogo: React.FC<MR1BrandLogoProps> = ({
  className = 'w-12 h-12',
  size,
  color = 'currentColor',
  variant = 'full',
  style,
}) => {
  const dimensionProps = size ? { width: size, height: size } : {};

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 600"
      fill={color}
      className={`inline-block shrink-0 select-none ${className}`}
      aria-label="MR1 - مهند رجب"
      role="img"
      style={style}
      {...dimensionProps}
    >
      <g id="mr1-logo-container">
        {/* ========================================================
            UPPER CALLIGRAPHIC LIGATURE: مهند رجب
            ======================================================== */}
        <g id="calligraphy-mohannd-ragab">
          {/* Main Left Crest (The sweeping tall Dal 'د' of مهند) */}
          <path d="M192 342 C178 322 164 290 162 255 C160 215 178 175 210 148 C222 138 238 132 248 140 C254 146 250 158 240 166 C225 178 212 195 204 218 C192 250 190 285 200 318 C204 330 208 340 212 348 C206 352 198 350 192 342 Z" />

          {/* Top Left Sickle Hook & Terminal Accent on the Dal */}
          <path d="M242 138 C252 132 262 140 258 152 C250 166 235 174 224 168 C224 156 232 144 242 138 Z" />

          {/* Curved Accent flourish on left outer edge */}
          <path d="M168 285 C172 298 178 312 185 322 C181 325 174 322 170 314 C164 304 164 294 168 285 Z" />

          {/* Inner Accent below Dal hook */}
          <path d="M198 350 C202 362 206 374 210 382 C207 385 200 384 196 376 C191 366 191 356 198 350 Z" />

          {/* Top Center Foliate Palmette / Three-Leaf Crown (above the Haa) */}
          {/* Left Leaf */}
          <path d="M292 148 C296 160 295 174 286 186 C282 178 280 165 284 154 C286 148 290 144 292 148 Z" />
          {/* Center Leaf */}
          <path d="M302 156 C307 166 308 180 300 190 C297 184 295 172 296 164 C297 158 300 154 302 156 Z" />
          {/* Right Leaf */}
          <path d="M315 168 C318 177 316 188 308 195 C308 189 308 180 311 173 C312 168 314 166 315 168 Z" />

          {/* Upper Right Tashkeel / Flourish Accent */}
          <path d="M344 172 C350 186 352 206 344 222 C339 217 340 200 343 186 C343 178 344 172 344 172 Z" />
          <path d="M358 200 C363 198 368 202 365 210 C360 219 350 224 345 219 C345 210 353 203 358 200 Z" />

          {/* Upper Right Alef/Vertical Stroke */}
          <path d="M352 228 C356 222 362 225 364 232 C362 244 352 258 347 270 C343 264 344 252 347 240 Z" />

          {/* The Main 'Mohannd' Ligature (Meem loop, Haa heart-knot, Noon tooth & Dal base) */}
          <path d="M388 245 C404 258 412 276 404 294 C396 308 378 318 362 316 C350 314 344 304 350 292 C358 276 378 268 390 276 C392 280 392 286 386 290 C378 292 368 296 365 304 C365 307 370 309 378 307 C390 302 396 288 390 272 C383 258 366 252 350 256 C326 260 305 284 284 300 C265 312 241 320 218 316 C194 311 176 292 178 268 C182 240 206 222 230 225 C248 227 266 244 274 260 C278 268 284 270 290 264 C302 252 320 238 342 232 C358 228 376 234 388 245 Z" />

          {/* Center Haa Inner Loop */}
          <path d="M266 254 C257 266 247 280 253 292 C260 300 272 296 281 287 C290 278 294 264 286 254 C280 248 270 249 266 254 Z" />

          {/* Noon Dot (Diamond square at upper center-left) */}
          <path d="M236 210 L246 220 L236 230 L226 220 Z" />

          {/* Great Sweeping Raa Arc ('ر' supporting baseline swoop underneath) */}
          <path d="M370 320 C377 328 379 340 376 350 C364 384 346 418 316 440 C280 468 228 478 182 468 C164 462 153 451 156 442 C158 438 167 438 178 442 C214 454 264 450 298 424 C324 404 340 372 347 338 C349 326 355 317 362 320 Z" />

          {/* Small Tail Accent at bottom-left of Raa */}
          <path d="M152 452 C146 461 152 472 163 476 C171 478 178 474 175 465 C171 457 160 452 152 452 Z" />

          {/* Jeem and Baa ('ـجب') nested inside the Raa bowl */}
          <path d="M260 366 C290 360 326 362 354 370 C362 372 366 380 358 384 C346 392 326 394 305 394 C284 394 266 399 257 408 C266 410 290 410 314 408 C338 405 362 396 378 382 C382 379 389 382 387 390 C380 408 356 422 326 428 C294 434 260 432 236 418 C224 408 226 394 238 384 C248 374 266 370 282 368 C272 366 260 365 254 363 C250 360 254 358 260 366 Z" />

          {/* Jeem Dot (Diamond square centered below the Jeem body) */}
          <path d="M310 435 L320 445 L310 455 L300 445 Z" />
        </g>

        {/* ========================================================
            LOWER TYPOGRAPHY: MR1 (Modern Wide High-Tech Geometric Cut)
            ======================================================== */}
        {variant === 'full' && (
          <g id="typography-mr1">
            {/* Letter 'M' (Wide, sturdy vertical pillars, sharp acute center V) */}
            <path d="M172 505 L192 505 L212 540 L232 505 L252 505 L252 560 L232 560 L232 532 L216 558 L208 558 L192 532 L192 560 L172 560 Z" />

            {/* Letter 'R' (Rounded shoulder with modern horizontal geometric cut) */}
            <path d="M268 505 L306 505 C320 505 330 512 330 525 C330 534 324 541 313 544 L332 560 L308 560 L294 547 L287 547 L287 560 L268 560 Z M287 520 L304 520 C309 520 312 522 312 527 C312 532 309 534 304 534 L287 534 Z" />

            {/* Numeral '1' (Sharp angled left flag, thick solid stem, flat base) */}
            <path d="M344 518 L364 505 L364 560 L342 560 L342 528 L337 530 Z" />
          </g>
        )}
      </g>
    </svg>
  );
};

export default MR1BrandLogo;
